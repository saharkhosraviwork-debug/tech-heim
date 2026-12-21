"use client";

export default function ContactForm() {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="* Your name"
        required
        className="h-10 w-full rounded-[8px] border border-gray-300 px-3 text-[16px] outline-none focus:border-[#0C68F4]"
      />

      <input
        type="email"
        placeholder="* Email"
        required
        className="h-10 w-full rounded-[8px] border border-gray-300 px-3 text-[16px] outline-none focus:border-hover"
      />

      <textarea
        placeholder="Message"
        rows={5}
        required
        className="w-full rounded-[8px] border border-gray-300 p-4 text-[16px] outline-none focus:border-hover"
      />

      <button
        type="submit"
        className="h-[48px] w-full rounded-[8px] bg-hover text-[14px] text-white transition sm:w-[184px] sm:self-end cursor-pointer"
      >
        Submit
      </button>
    </form>
  );
}
