// src/components/users/Pagination.tsx

import React from "react";

type PaginationProps = {
    page: number;
    totalPages: number;
    onChange: (page: number) => void;
};

export const Pagination: React.FC<PaginationProps> = ({
                                                          page,
                                                          totalPages,
                                                          onChange,
                                                      }) => {
    if (totalPages <= 1) return null;

    const handlePrev = () => onChange(Math.max(1, page - 1));
    const handleNext = () => onChange(Math.min(totalPages, page + 1));

    return (
        <div className="flex items-center justify-between mt-4 text-xs text-slate-300">
      <span>
        صفحه {page} از {totalPages}
      </span>
            <div className="flex gap-2">
                <button
                    onClick={handlePrev}
                    disabled={page === 1}
                    className="px-3 py-1 rounded-full border border-slate-600 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    قبلی
                </button>
                <button
                    onClick={handleNext}
                    disabled={page === totalPages}
                    className="px-3 py-1 rounded-full border border-slate-600 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    بعدی
                </button>
            </div>
        </div>
    );
};
