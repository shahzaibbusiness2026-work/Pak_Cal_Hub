import React from 'react';
import type { InputFieldConfig } from '../../types/calculator';
import { formatPKR } from '../../lib/utils/formatters';

function display(field: InputFieldConfig, value: unknown): string {
  if (field.type === 'toggle') return value ? 'Yes' : 'No';
  if (field.type === 'select') return field.options?.find((option) => String(option.value) === String(value))?.label ?? String(value);
  if (value === '' || value === undefined || value === null) return '';
  if (value === -1 && field.defaultValue === -1) return '';
  if (field.type === 'currency') return formatPKR(value as number);
  return String(value);
}

/** What the person entered, printed on the receipt so the result can be checked later. */
export default function PrintDetails({ fields, inputs }: { fields: InputFieldConfig[]; inputs: Record<string, any> }) {
  const rows = fields
    .filter((field) => !field.showWhen?.some((rule) =>
      ('equals' in rule && inputs[rule.fieldId] !== rule.equals) || ('notEquals' in rule && inputs[rule.fieldId] === rule.notEquals)))
    .map((field) => ({ id: field.id, label: field.label, value: display(field, inputs[field.id]) }))
    .filter((row) => row.value !== '' && row.value !== '0' && row.value !== 'Rs. 0' && row.value !== 'No');
  if (rows.length === 0) return null;
  return (
    <section className="print-details" aria-hidden="true">
      <h3>Details entered</h3>
      <dl>
        {rows.map((row) => <div key={row.id}><dt>{row.label}</dt><dd>{row.value}</dd></div>)}
      </dl>
    </section>
  );
}
