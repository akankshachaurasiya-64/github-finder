function searchUser() {

    var username = document.getElementById("search").value;

    var profile = document.getElementById("profile");

    if (username == "") {
        profile.innerHTML = "Please enter username";
        return;
    }

    fetch("https://api.github.com/users/" + username)
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {

            profile.innerHTML =
                "<img src='" + data.avatar_url + "' width='120'>" +
                "<h2>" + data.login + "</h2>" +
                "<p>Followers: " + data.followers + "</p>" +
                "<p>Following: " + data.following + "</p>" +
                "<p>Repositories: " + data.public_repos + "</p>";
        });
}
