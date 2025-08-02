
  function filterTeam() {
    const filter = document.getElementById("roleFilter").value.toLowerCase();
    const members = document.querySelectorAll(".member");
    members.forEach(member => {
      const role = member.querySelector(".role").textContent.toLowerCase();
      member.style.display = (filter === 'all' || role.includes(filter)) ? 'block' : 'none';
    });
  }
