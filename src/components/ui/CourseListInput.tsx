'use client';

import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

interface CourseListInputProps {
  /** "3:A, 4:B+" — credit hours and grade for each course. */
  value: string;
  onChange: (value: string) => void;
}

const GRADES = ['A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'F'];
const parse = (value: string) =>
  value.split(',').map((row) => row.split(':').map((part) => part.trim())).map(([credits = '', grade = '']) => ({ credits, grade }));
const serialise = (rows: Array<{ credits: string; grade: string }>) => rows.map((row) => `${row.credits}:${row.grade}`).join(', ');

/** One row per course, so nobody has to type the "credits:grade" format. */
export default function CourseListInput({ value, onChange }: CourseListInputProps) {
  const rows = parse(value);
  const update = (index: number, patch: Partial<{ credits: string; grade: string }>) =>
    onChange(serialise(rows.map((row, i) => (i === index ? { ...row, ...patch } : row))));

  return (
    <fieldset>
      <legend className="form-label">Your courses</legend>
      <p className="form-help mt-1">Enter credit hours and the grade, or a grade point such as 3.7.</p>
      <div className="mt-3 grid grid-cols-[1fr_1fr_44px] gap-x-3 gap-y-2">
        <span className="text-sm text-slate-600 dark:text-slate-400" aria-hidden="true">Credit hours</span>
        <span className="text-sm text-slate-600 dark:text-slate-400" aria-hidden="true">Grade</span>
        <span />
        {rows.map((row, index) => (
          <React.Fragment key={index}>
            <input
              type="number" inputMode="decimal" min={0} step={0.5} value={row.credits}
              aria-label={`Course ${index + 1} credit hours`}
              onChange={(e) => update(index, { credits: e.target.value })}
              className="form-input tnum"
            />
            <input
              type="text" list="grade-options" value={row.grade} autoComplete="off"
              aria-label={`Course ${index + 1} grade`}
              onChange={(e) => update(index, { grade: e.target.value.replace(/[,:]/g, '').toUpperCase() })}
              className="form-input"
            />
            <button
              type="button" disabled={rows.length === 1} aria-label={`Remove course ${index + 1}`}
              onClick={() => onChange(serialise(rows.filter((_, i) => i !== index)))}
              className="flex h-12 w-11 items-center justify-center rounded-lg text-slate-500 hover:text-red-700 disabled:opacity-30 dark:text-slate-400"
            >
              <Trash2 className="h-5 w-5" aria-hidden="true" />
            </button>
          </React.Fragment>
        ))}
      </div>
      <datalist id="grade-options">{GRADES.map((grade) => <option key={grade} value={grade} />)}</datalist>
      <button type="button" onClick={() => onChange(serialise([...rows, { credits: '3', grade: 'B' }]))} className="btn-secondary mt-3">
        <Plus className="h-4 w-4" aria-hidden="true" /> Add a course
      </button>
    </fieldset>
  );
}
