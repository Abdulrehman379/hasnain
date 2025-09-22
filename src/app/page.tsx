"use client"
import React, { useState } from "react"

const Page: React.FC = () => {
  const [page, setPage] = useState<"home" | "about" | "contact">("home")

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans flex flex-col">
      <header className="border-b fixed top-0 w-full bg-white z-10 shadow-sm">
        <nav className="flex justify-center gap-8 p-4 font-semibold text-lg">
          <button onClick={() => setPage("home")} className={`${page==="home" ? "border-b-2 border-black" : ""}`}>Home</button>
          <button onClick={() => setPage("about")} className={`${page==="about" ? "border-b-2 border-black" : ""}`}>About</button>
          <button onClick={() => setPage("contact")} className={`${page==="contact" ? "border-b-2 border-black" : ""}`}>Contact</button>
        </nav>
      </header>

      <main className="pt-28 px-6 flex-1">
        {page==="home" && (
          <section className="max-w-5xl mx-auto text-center space-y-6">
            <h1 className="text-5xl font-extrabold">Abdul Rehman</h1>
            <p className="text-lg text-gray-700">Minimal, clean and modern design.</p>
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80" alt="Office workspace" className="mx-auto rounded-xl shadow-lg w-128 max-w-3xl"/>
          </section>
        )}
        {page==="about" && <div className="max-w-3xl mx-auto text-center">About Abdul Rehman – Minimalist Developer</div>}
        {page==="contact" && <div className="max-w-3xl mx-auto text-center">📧 abdulrehmanbhatti976@gmail.com | 📞 345 8229007</div>}
      </main>
    </div>
  )
}

export default Page
