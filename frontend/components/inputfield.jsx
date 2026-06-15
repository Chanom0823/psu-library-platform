'use client';

export default function InputField({
  label,
  name,
  type = 'text', // กำหนดค่าเริ่มต้นเป็น text
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  required = false, // ถ้าเป็น true จะแสดงเครื่องหมาย * สีแดง
  disabled = false, // ถ้าเป็น true จะทำให้ช่องกรอกข้อมูลไม่สามารถแก้ไขได้
}) {
  return (
    <div className="w-full">
      <label className="block text-sm font-bold text-slate-800 mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        disabled={disabled}
        className={`w-full px-4 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 transition placeholder-slate-400 font-medium ${
          error
            ? 'border-red-400 focus:ring-red-500/10 focus:border-red-500 bg-red-50/20 text-red-900' // สไตล์เมื่อเกิด Error
            : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800' // สไตล์ปกติ
        }`}
      />

      {error && (
        <p className="text-xs text-red-500 mt-1.5 font-semibold pl-1 animate-in fade-in duration-100">
          {error}
        </p>
      )}
    </div>
  );
}