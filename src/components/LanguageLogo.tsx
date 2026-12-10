import React from 'react';

import dsaLogo from 'devicon/icons/thealgorithms/thealgorithms-original.svg';
import leetcodeLogo from 'devicon/icons/leetcode/leetcode-original.svg';
import pythonLogo from 'devicon/icons/python/python-original.svg';
import jsLogo from 'devicon/icons/javascript/javascript-original.svg';
import tsLogo from 'devicon/icons/typescript/typescript-original.svg';
import cLogo from 'devicon/icons/c/c-original.svg';
import cppLogo from 'devicon/icons/cplusplus/cplusplus-original.svg';
import javaLogo from 'devicon/icons/java/java-original.svg';
import csharpLogo from 'devicon/icons/csharp/csharp-original.svg';
import goLogo from 'devicon/icons/go/go-original.svg';
import rustLogo from 'devicon/icons/rust/rust-original.svg';
import swiftLogo from 'devicon/icons/swift/swift-original.svg';
import kotlinLogo from 'devicon/icons/kotlin/kotlin-original.svg';
import phpLogo from 'devicon/icons/php/php-original.svg';
import rubyLogo from 'devicon/icons/ruby/ruby-original.svg';
import dartLogo from 'devicon/icons/dart/dart-original.svg';
import flutterLogo from 'devicon/icons/flutter/flutter-original.svg';
import rLogo from 'devicon/icons/r/r-original.svg';
import scalaLogo from 'devicon/icons/scala/scala-original.svg';
import perlLogo from 'devicon/icons/perl/perl-original.svg';
import luaLogo from 'devicon/icons/lua/lua-original.svg';
import html5Logo from 'devicon/icons/html5/html5-original.svg';
import css3Logo from 'devicon/icons/css3/css3-original.svg';
import reactLogo from 'devicon/icons/react/react-original.svg';
import nextjsLogo from 'devicon/icons/nextjs/nextjs-original.svg';
import angularLogo from 'devicon/icons/angular/angular-original.svg';
import vueLogo from 'devicon/icons/vuejs/vuejs-original.svg';
import nodejsLogo from 'devicon/icons/nodejs/nodejs-original.svg';
import expressLogo from 'devicon/icons/express/express-original.svg';
import tailwindLogo from 'devicon/icons/tailwindcss/tailwindcss-original.svg';
import bootstrapLogo from 'devicon/icons/bootstrap/bootstrap-original.svg';
import androidLogo from 'devicon/icons/android/android-original.svg';
import composeLogo from 'devicon/icons/jetpackcompose/jetpackcompose-original.svg';
import sqlLogo from 'devicon/icons/postgresql/postgresql-original.svg';
import mysqlLogo from 'devicon/icons/mysql/mysql-original.svg';
import mongoLogo from 'devicon/icons/mongodb/mongodb-original.svg';
import sqliteLogo from 'devicon/icons/sqlite/sqlite-original.svg';
import firebaseLogo from 'devicon/icons/firebase/firebase-original.svg';
import redisLogo from 'devicon/icons/redis/redis-original.svg';
import bashLogo from 'devicon/icons/bash/bash-original.svg';
import linuxLogo from 'devicon/icons/linux/linux-original.svg';
import dockerLogo from 'devicon/icons/docker/docker-original.svg';
import gitLogo from 'devicon/icons/git/git-original.svg';
import githubLogo from 'devicon/icons/github/github-original.svg';
import gccLogo from 'devicon/icons/gcc/gcc-original.svg';

const LOGO_MAP: Record<string, { src: string; alt: string }> = {
  dsa: { src: dsaLogo, alt: 'Data Structures & Algorithms' },
  'data-structures': { src: dsaLogo, alt: 'Data Structures' },
  algorithms: { src: leetcodeLogo, alt: 'Algorithms' },
  'problem-solving': { src: leetcodeLogo, alt: 'Problem Solving' },
  'competitive-programming': { src: leetcodeLogo, alt: 'Competitive Programming' },
  python: { src: pythonLogo, alt: 'Python' },
  javascript: { src: jsLogo, alt: 'JavaScript' },
  typescript: { src: tsLogo, alt: 'TypeScript' },
  c: { src: cLogo, alt: 'C' },
  cpp: { src: cppLogo, alt: 'C++' },
  java: { src: javaLogo, alt: 'Java' },
  csharp: { src: csharpLogo, alt: 'C#' },
  go: { src: goLogo, alt: 'Go' },
  rust: { src: rustLogo, alt: 'Rust' },
  swift: { src: swiftLogo, alt: 'Swift' },
  kotlin: { src: kotlinLogo, alt: 'Kotlin' },
  php: { src: phpLogo, alt: 'PHP' },
  ruby: { src: rubyLogo, alt: 'Ruby' },
  dart: { src: dartLogo, alt: 'Dart' },
  flutter: { src: flutterLogo, alt: 'Flutter & Dart' },
  r: { src: rLogo, alt: 'R' },
  scala: { src: scalaLogo, alt: 'Scala' },
  perl: { src: perlLogo, alt: 'Perl' },
  lua: { src: luaLogo, alt: 'Lua' },
  'react-native': { src: reactLogo, alt: 'React Native' },
  android: { src: androidLogo, alt: 'Android Development' },
  'jetpack-compose': { src: composeLogo, alt: 'Jetpack Compose' },
  html5: { src: html5Logo, alt: 'HTML5' },
  css3: { src: css3Logo, alt: 'CSS3' },
  'react-web': { src: reactLogo, alt: 'React' },
  react: { src: reactLogo, alt: 'React' },
  nextjs: { src: nextjsLogo, alt: 'Next.js' },
  angular: { src: angularLogo, alt: 'Angular' },
  vuejs: { src: vueLogo, alt: 'Vue.js' },
  nodejs: { src: nodejsLogo, alt: 'Node.js' },
  expressjs: { src: expressLogo, alt: 'Express.js' },
  tailwindcss: { src: tailwindLogo, alt: 'Tailwind CSS' },
  bootstrap: { src: bootstrapLogo, alt: 'Bootstrap' },
  sql: { src: sqlLogo, alt: 'SQL' },
  mysql: { src: mysqlLogo, alt: 'MySQL' },
  postgresql: { src: sqlLogo, alt: 'PostgreSQL' },
  mongodb: { src: mongoLogo, alt: 'MongoDB' },
  sqlite: { src: sqliteLogo, alt: 'SQLite' },
  firebase: { src: firebaseLogo, alt: 'Firebase' },
  redis: { src: redisLogo, alt: 'Redis' },
  dbms: { src: sqlLogo, alt: 'DBMS' },
  'operating-systems': { src: linuxLogo, alt: 'Operating Systems' },
  'computer-networks': { src: githubLogo, alt: 'Computer Networks' },
  oop: { src: javaLogo, alt: 'Object-Oriented Programming' },
  'software-engineering': { src: gitLogo, alt: 'Software Engineering' },
  'computer-architecture': { src: gccLogo, alt: 'Computer Architecture' },
  'system-design': { src: dockerLogo, alt: 'System Design' },
  bash: { src: bashLogo, alt: 'Bash' },
  linux: { src: linuxLogo, alt: 'Linux Fundamentals' },
  docker: { src: dockerLogo, alt: 'Docker' },
  git: { src: gitLogo, alt: 'Git & GitHub' }
};

interface LanguageLogoProps {
  trackId: string;
  className?: string;
}

export const LanguageLogo: React.FC<LanguageLogoProps> = ({
  trackId,
  className = 'w-10 h-10'
}) => {
  const entry = LOGO_MAP[trackId] || LOGO_MAP.javascript;

  return (
    <div
      className={`flex items-center justify-center rounded-xl border border-slate-200/80 bg-white p-1.5 shadow-2xs ${className}`}
    >
      <img
        src={entry.src}
        alt={`${entry.alt} official logo`}
        className="h-full w-full object-contain"
        loading="lazy"
      />
    </div>
  );
};
