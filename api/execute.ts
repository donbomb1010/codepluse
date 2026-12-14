interface ReqLike {
  method?: string;
  body?: { language?: string; code?: string; stdin?: string };
}

interface ResLike {
  status: (code: number) => ResLike;
  json: (data: unknown) => void;
}

const PISTON_LANG_MAP: Record<string, { language: string; version: string }> = {
  python: { language: 'python', version: '3.10.0' },
  c: { language: 'c', version: '10.2.0' },
  'c++': { language: 'c++', version: '10.2.0' },
  cpp: { language: 'c++', version: '10.2.0' },
  java: { language: 'java', version: '15.0.2' },
  go: { language: 'go', version: '1.16.2' },
  rust: { language: 'rust', version: '1.68.2' },
  dart: { language: 'dart', version: '2.19.6' },
  php: { language: 'php', version: '8.2.3' },
  ruby: { language: 'ruby', version: '3.0.1' },
  kotlin: { language: 'kotlin', version: '1.8.20' },
  swift: { language: 'swift', version: '5.3.3' },
  'c#': { language: 'csharp', version: '6.12.0' },
  csharp: { language: 'csharp', version: '6.12.0' },
  bash: { language: 'bash', version: '5.2.0' }
};

export default async function handler(req: ReqLike, res: ResLike) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const runnerUrl = process.env.CODE_RUNNER_URL;
  if (!runnerUrl) {
    res.status(503).json({
      configured: false,
      error: 'Remote compiler API is not configured. Set CODE_RUNNER_URL (Piston-compatible endpoint) to enable server execution.'
    });
    return;
  }

  const { language = '', code = '', stdin = '' } = req.body || {};
  const mapped = PISTON_LANG_MAP[language.toLowerCase()];
  if (!mapped) {
    res.status(400).json({ error: `Unsupported remote runtime language: ${language}` });
    return;
  }

  try {
    const response = await fetch(runnerUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        language: mapped.language,
        version: mapped.version,
        files: [{ content: code }],
        stdin
      })
    });
    const data = (await response.json()) as {
      run?: { stdout?: string; stderr?: string; code?: number };
    };
    const stdout = data?.run?.stdout || '';
    const stderr = data?.run?.stderr || '';
    const exitCode = data?.run?.code ?? 0;

    res.status(200).json({
      configured: true,
      success: exitCode === 0 && !stderr,
      output: stdout.trimEnd(),
      error: stderr.trimEnd() || undefined
    });
  } catch (err) {
    res.status(502).json({
      configured: true,
      success: false,
      error: err instanceof Error ? err.message : 'Remote compiler execution failed.'
    });
  }
}
