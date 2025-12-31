const profiles = [
  {
    fullName: "Aarav Mehta",
    image:
      "https://images.unsplash.com/photo-1662838358778-9289374ba1d3?q=80&w=1097&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    profession: "Frontend Developer",
    description:
      "Passionate about building accessible, pixel-perfect web interfaces using modern JavaScript frameworks.",
  },
  {
    fullName: "Neha Sharma",
    image:
      "https://images.unsplash.com/photo-1624610806209-82a4cbb4339a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    profession: "UI/UX Designer",
    description:
      "Designs intuitive user experiences with a strong focus on usability, aesthetics, and human-centered design.",
  },
  {
    fullName: "Rohan Verma",
    image:
      "https://images.unsplash.com/photo-1618926749434-0578ceecdfab?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    profession: "Backend Developer",
    description:
      "Specializes in building scalable server-side systems and APIs with performance and security in mind.",
  },
  {
    fullName: "Isha Kapoor",
    image:
      "https://images.unsplash.com/photo-1558377235-802c801ab268?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjN8fGluZGlhbiUyMHdvbWFufGVufDB8fDB8fHww",
    profession: "Digital Marketer",
    description:
      "Data-driven marketer focused on growing brands through SEO, content strategy, and performance campaigns.",
  },
];

const containerEl = document.querySelector(".container");

function renderCards() {
  let clutter = "";
  profiles.forEach(function (obj, idx) {
    clutter += `
        <div class="profile-card" data-index="${idx}">
            <div class="card-wrapper">
                <div class="img-container">
                    <img src=${obj.image} alt="profile">
                </div>
                <h3>${obj.fullName}</h3>
                <h4>${obj.profession}</h4>
                <p>${obj.description}</p>
            </div>
        </div>
        `;
  });
  containerEl.innerHTML = clutter;
}
renderCards();
