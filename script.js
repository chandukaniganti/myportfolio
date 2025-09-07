fetch("data.json")
  .then(res => res.json())
  .then(data => {
    document.querySelector(".profile-pic").src = data.intro.profilePic;
    document.querySelector(".nav-profile-pic").src = data.intro.profilePic;
    document.querySelector(".nav-name").textContent = data.intro.name;

    // Hero section
    document.getElementById("greeting").textContent = data.intro.greeting;
    document.getElementById("name").textContent = data.intro.name;
    document.getElementById("subtitle").textContent = data.intro.subtitle;

    // About
    document.getElementById("bio").textContent = data.about.bio;
    document.getElementById("email").textContent = data.about.email;
    document.getElementById("email").href = `mailto:${data.about.email}`;
    document.getElementById("location").textContent = data.about.location;

    // Skills
    const skillsList = document.getElementById("skills-list");
    data.skills.forEach(skill => {
      const li = document.createElement("li");
      li.textContent = skill;
      skillsList.appendChild(li);
    });

    // Education
    const eduList = document.getElementById("education-list");
    data.education.forEach(item => {
      const li = document.createElement("li");
      li.innerHTML = `<strong>${item.degree}</strong> — ${item.institution} (${item.year})`;
      eduList.appendChild(li);
    });

    // Experience
    const expList = document.getElementById("experience-list");
    data.experience.forEach(item => {
      const li = document.createElement("li");
      li.innerHTML = `<strong>${item.role}</strong> — ${item.period}`;
      expList.appendChild(li);
    });

    // Contact
    document.getElementById("contact-email").textContent = data.contact.email;
    document.getElementById("contact-email").href = `mailto:${data.contact.email}`;
    document.getElementById("contact-phone").textContent = data.contact.phone;
  });
