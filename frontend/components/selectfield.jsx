'use client';

export default function SelectField({
  label,
  name,
  value,
  onChange,
  options = [], // อาร์เรย์ของตัวเลือก เช่น [{ id: 1, name: 'บริการ...' }]
  placeholder = '-- เลือกประเภท --',
  error,
  required = false,
  disabled = false,
}) {
  return (
    <div className="w-full">

      <label className="block text-sm font-bold text-slate-800 mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>


      <div className="relative">
        <select
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={`w-full px-4 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 transition bg-white appearance-none pr-10 font-medium ${
            error
              ? 'border-red-400 focus:ring-red-500/10 focus:border-red-500 bg-red-50/20 text-red-900' // สไตล์เมื่อมี Error
              : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800' // สไตล์ปกติ
          }`}
        >

          <option value="">{placeholder}</option>
          

          {options.map((option) => (
            <option key={option.id} value={option.id}>
              {option.name}
            </option>
          ))}
        </select>

        <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-400">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>


      {error && (
        <p className="text-xs text-red-500 mt-1.5 font-semibold pl-1">
          {error}
        </p>
      )}
    </div>
  );
}