import React from 'react';
import { Github, Code2, Database, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-navy-200 bg-white py-6 px-4 sm:px-6 lg:px-8 text-xs text-navy-500">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left */}
        <div className="flex items-center gap-2 text-center sm:text-left">
          <span>Built by</span>
          <strong className="text-navy-800 font-semibold">Akhila Madasthu</strong>
          <span className="text-navy-300">|</span>
          <span className="font-medium text-navy-600">Data Analytics Project</span>
        </div>

        {/* Center / Stack Badges */}
        <div className="flex items-center gap-2 text-[11px] font-mono text-navy-400">
          <span>Python</span>
          <span>•</span>
          <span>Pandas</span>
          <span>•</span>
          <span>Seaborn</span>
          <span>•</span>
          <span>React BI Engine</span>
        </div>

        {/* Right GitHub Link */}
        <div>
          <a
            href="https://github.com/AkhilaMadasthu/DataAnalysis-JobMarket"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-navy-700 hover:text-brand-600 font-medium transition-colors"
          >
            <Github className="w-4 h-4" />
            <span>GitHub Repository</span>
            <ExternalLink className="w-3 h-3 text-navy-400" />
          </a>
        </div>
      </div>
    </footer>
  );
}
