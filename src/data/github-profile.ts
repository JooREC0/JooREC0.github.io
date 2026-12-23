interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  url: string;
  summary: string;
  period?: string;
}

// Mirrors the public profile at https://github.com/JooREC0.
export const portfolioProjects: readonly PortfolioProject[] = [
  {
    id: 'inodefence',
    title: 'InodeFence',
    category: '캡스톤 팀 프로젝트',
    url: 'https://github.com/TheWaitForAGI/InodeFence',
    summary: 'TAR 압축 해제 전후의 파일시스템 상태를 비교해, 압축 해제가 지정된 폴더 밖의 파일에 영향을 주는지 검사하는 연구 도구입니다.',
  },
  {
    id: 'ctf-os',
    title: 'CTF-OS',
    category: 'WhateverTakes 팀 프로젝트',
    url: 'https://github.com/whatevertakes/CTF-OS',
    summary: 'CTF 문제의 풀이를 지원하고, 분석 과정과 제출 결과를 문제별로 기록하는 Python 기반 CLI 도구입니다.',
  },
  {
    id: 'bbs',
    title: 'BBS',
    category: '개인 프로젝트',
    period: '2026.05 – 2026.06',
    url: 'https://github.com/JooREC0/bbs',
    summary: 'Node.js, Express, EJS, Oracle Database로 만든 웹 게시판입니다. 회원가입·로그인, 게시글 작성·수정·삭제·검색, 댓글·대댓글, 파일 첨부 기능을 제공합니다.',
  },
];

export const competition = {
  name: '2026 KISIA 정보보호 경진대회',
  result: '본선 진출',
  month: '2026-08',
  dateLabel: '2026.08',
};
