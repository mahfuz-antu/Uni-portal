document.querySelector(".menu-toggle").addEventListener("click", () => {
  document.querySelector(".navbar").classList.toggle("active");
});

if (document.getElementById("course-list")) {
  const courseList = document.getElementById("course-list");
  courses.forEach(course => {
    const li = document.createElement("li");
    li.textContent = course;
    courseList.appendChild(li);
  });
}

if (document.getElementById("university-list")) {
  const universityList = document.getElementById("university-list");
  universities.forEach(uni => {
    const li = document.createElement("li");
    li.textContent = uni;
    universityList.appendChild(li);
  });
}

if (document.getElementById("course")) {
  const courseDropdown = document.getElementById("course");
  courses.forEach(course => {
    const option = document.createElement("option");
    option.value = course;
    option.textContent = course;
    courseDropdown.appendChild(option);
  });
}

if (document.getElementById("university")) {
  const uniDropdown = document.getElementById("university");
  universities.forEach(uni => {
    const option = document.createElement("option");
    option.value = uni;
    option.textContent = uni;
    uniDropdown.appendChild(option);
  });
}