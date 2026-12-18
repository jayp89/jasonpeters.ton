import React from 'react';
import StyledText from '../TextWithTonIcon';

// Biography chapter typography. Heading levels are semantic for indexing:
// chapter = h2, sub-chapter = h3, sub-sub = h4. Text itself is unchanged
// (all copy still comes from translations.ts).
export const SectionHeader: React.FC<{ children: React.ReactNode; id?: string }> = ({ children, id }) => (
  <h2 id={id} className="font-orbitron font-extrabold uppercase leading-[1.08] text-[clamp(1.45rem,6vw,2.6rem)] [overflow-wrap:break-word] min-w-0 pr-10 text-white mb-7 md:mb-9 flex items-start gap-3">
    <span aria-hidden="true" className="mt-1.5 inline-block h-[0.9em] w-[0.28em] shrink-0 bg-[#CCFF00] shadow-[0_0_18px_rgba(204,255,0,0.55)]" />
    <span>{children}<span aria-hidden="true" className="text-[#CCFF00]">.</span></span>
  </h2>
);

export const SubHeader: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h3 className="font-orbitron text-xl md:text-2xl font-bold text-white mt-10 md:mt-12 mb-5 pl-4 border-l-[3px] border-[#FFB300]">{children}</h3>
);

export const SubSubHeader: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h3 className="font-orbitron text-lg md:text-xl font-bold text-[#CCFF00] mt-9 md:mt-10 mb-4 flex items-center gap-3">
        <span aria-hidden="true" className="inline-block w-2.5 h-2.5 bg-[#CCFF00] shrink-0"></span>
        {children}
    </h3>
);

export const SubSubSubHeader: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h3 className="font-orbitron text-lg md:text-xl font-bold text-[#CCFF00] mt-2 mb-4 flex items-center gap-3">
        <span aria-hidden="true" className="inline-block w-2.5 h-2.5 bg-[#FFB300] shrink-0"></span>
        {children}
    </h3>
);

export const BioParagraph: React.FC<{ children?: React.ReactNode; className?: string; html?: string }> = ({ children, className, html }) => {
    const baseClasses = "text-gray-200 leading-[1.75] text-[1.05rem] md:text-lg mb-6 md:mb-7 tracking-wide max-w-3xl";
    if (html) {
        return <p className={`${baseClasses} ${className ?? ''}`} dangerouslySetInnerHTML={{ __html: html }} />;
    }
    return <p className={`${baseClasses} ${className ?? ''}`}>{children}</p>;
};

export const BioTable: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="heat-scroll overflow-x-auto my-8 md:my-10 clip-corner-sm border border-white/10 bg-black/40" tabIndex={0} aria-label="Table, scrollable">
        <table className="w-full min-w-[620px] text-left border-collapse">{children}</table>
    </div>
);

export const BioTableHead: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <thead className="bg-[#CCFF00]">{children}</thead>
);

export const BioTableHeader: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <th scope="col" className="p-3.5 md:p-5 font-bold text-black border-b border-black/20 font-orbitron tracking-wider text-xs md:text-sm uppercase">{children}</th>
);

export const BioTableBody: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <tbody className="divide-y divide-white/5">{children}</tbody>
);

export const BioTableRow: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <tr className="hover:bg-[#CCFF00]/5 transition-colors duration-200 group">{children}</tr>
);

export const BioTableCell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <td className="p-3.5 md:p-5 align-top text-gray-200 text-[0.95rem] md:text-base leading-relaxed group-hover:text-white transition-colors">{children}</td>
);

export const BioOrderedList: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <ol className="list-decimal list-outside ml-6 space-y-4 text-gray-200 leading-relaxed text-[1.05rem] md:text-lg mb-8 max-w-3xl marker:text-[#CCFF00] marker:font-orbitron marker:font-bold">{children}</ol>
);

export const BioListItem: React.FC<{ children?: React.ReactNode; html?: string }> = ({ children, html }) => {
    if (html) {
        return <li className="pl-3" dangerouslySetInnerHTML={{ __html: html }} />;
    }
    return <li className="pl-3">{children}</li>;
};
