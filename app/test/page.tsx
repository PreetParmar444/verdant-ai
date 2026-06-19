"use client";

export default function TestPage() {

  async function testAI() {

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: "How can I reduce my carbon footprint?",
      }),
    });

    const data = await res.json();

    console.log(data);

    alert(JSON.stringify(data));
  }

  return (
    <div className="p-10">

      <button
        onClick={testAI}
        className="rounded bg-green-500 px-6 py-4"
      >
        Test Gemini
      </button>

    </div>
  );

}