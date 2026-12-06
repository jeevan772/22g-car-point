export default function SupportPage() {
  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-blue-100 shadow-sm p-6 space-y-4">
      <h1 className="text-xl font-extrabold text-[#092c6c]">Contact &amp; Support</h1>
      <p className="text-sm text-slate-600">Reach our 22G CAR POINT support team for vehicle inspection or RC transfer help.</p>
      <div className="grid sm:grid-cols-2 gap-3">
        <div className="p-4 rounded-2xl bg-[#f3f7ff] border border-blue-100">
          <div className="text-xs font-semibold text-slate-500">Helpline</div>
          <div className="text-base font-bold text-[#092c6c] mt-1">+91 98765 43210</div>
        </div>
        <div className="p-4 rounded-2xl bg-[#f3f7ff] border border-blue-100">
          <div className="text-xs font-semibold text-slate-500">Email</div>
          <div className="text-base font-bold text-[#092c6c] mt-1">support@22gcarpoint.in</div>
        </div>
      </div>
    </div>
  );
}
