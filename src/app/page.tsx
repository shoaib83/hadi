 export default function Home() {
  return (
    <main style={{ fontFamily: "Arial, sans-serif", background: "#f8f9fa" }}>
      {/* Navbar */}
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 40px",
          background: "#0056d2",
          color: "#fff",
        }}
      >
        <h1 style={{ fontSize: "26px", fontWeight: "bold" }}>Coursera Clone</h1>
        <nav style={{ display: "flex", gap: "20px" }}>
          <span style={{ cursor: "pointer" }}>Home</span>
          <span style={{ cursor: "pointer" }}>Courses</span>
          <span style={{ cursor: "pointer" }}>About</span>
          <span style={{ cursor: "pointer" }}>Contact</span>
        </nav>
        <button
          style={{
            background: "#fff",
            color: "#0056d2",
            padding: "8px 16px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Sign In
        </button>
      </header>

      {/* Hero Section */}
      <section
        style={{
          textAlign: "center",
          padding: "60px 20px",
          background: "linear-gradient(135deg, #0056d2, #0a66c2)",
          color: "#fff",
        }}
      >
        <h2 style={{ fontSize: "40px", fontWeight: "bold" }}>
          Learn Without Limits 🚀
        </h2>
        <p style={{ fontSize: "18px", margin: "20px 0" }}>
          Build skills with courses, certificates, and degrees online from
          world-class universities and companies.
        </p>
        <input
          type="text"
          placeholder="What do you want to learn?"
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "none",
            width: "300px",
            marginRight: "10px",
          }}
        />
        <button
          style={{
            padding: "12px 24px",
            background: "#ffcc00",
            border: "none",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Search
        </button>
      </section>

      {/* Popular Courses */}
      <section
        style={{
          maxWidth: "1200px",
          margin: "40px auto",
          padding: "0 20px",
        }}
      >
        <h3 style={{ fontSize: "28px", marginBottom: "20px" }}>
          Popular Courses
        </h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "20px",
          }}
        >
          {[
            {
              title: "Web Development",
              uni: "University of London",
              img: "https://dummyimage.com/400x200/0056d2/fff&text=Web+Development",
            },
            {
              title: "Data Science",
              uni: "Stanford University",
              img: "https://dummyimage.com/400x200/0a66c2/fff&text=Data+Science",
            },
            {
              title: "AI & Machine Learning",
              uni: "DeepLearning.AI",
              img: "https://dummyimage.com/400x200/003366/fff&text=AI+%26+ML",
            },
            {
              title: "Digital Marketing",
              uni: "Google",
              img: "https://dummyimage.com/400x200/336699/fff&text=Marketing",
            },
          ].map((course, i) => (
            <div
              key={i}
              style={{
                background: "#fff",
                borderRadius: "12px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                overflow: "hidden",
              }}
            >
              <img
                src={course.img}
                alt={course.title}
                style={{ width: "100%", height: "auto" }}
              />
              <div style={{ padding: "15px" }}>
                <h4 style={{ fontSize: "20px", fontWeight: "bold" }}>
                  {course.title}
                </h4>
                <p style={{ color: "#555" }}>{course.uni}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          background: "#002244",
          color: "#fff",
          textAlign: "center",
          padding: "30px",
          marginTop: "40px",
        }}
      >
        <p>© 2025 Coursera Clone by Shoaib. All Rights Reserved.</p>
      </footer>
    </main>
  );
}
