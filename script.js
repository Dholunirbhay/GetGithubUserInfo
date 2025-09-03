let searchbtn = document.querySelector(".search");
let usernameinp = document.querySelector(".usernameinp");
let cardBox = document.querySelector(".card-box");

function getProfileData(username) {
  return fetch(`https://api.github.com/users/${username}`).then((raw) => {
    if (!raw.ok) throw new Error("user not found!");
    return raw.json();
  });
}

function getRepo(username) {
  return fetch(
    `https://api.github.com/users/${username}/repos?sort=updated`
  ).then((raw) => {
    if (!raw.ok) throw new Error("no repo found!");

    return raw.json();
  });
}

function decorateData(details) {
  let data = `<div class="flex flex-col md:flex-row items-center md:items-start gap-6">
        
        <!-- Avatar -->
        <img 
          src="${details.avatar_url}" 
          alt="GitHub Avatar" 
          class="w-32 h-32 rounded-full border-4 border-gray-200 dark:border-gray-700 shadow-md"
        />

        <!-- User Details -->
        <div class="flex-1">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white">${
            details.login
          }</h2>
          <p class="text-gray-600 dark:text-gray-400 mb-3">@${details.login}</p>
          <p class="text-gray-700 dark:text-gray-300 mb-5">
            ${details.bio ? details.bio : "no bio"}
          </p>

         
          <div class="grid grid-cols-3 gap-4 text-center mb-6">
            <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 shadow-sm">
              <p class="text-lg font-semibold text-gray-900 dark:text-white">${
                details.public_repos
              }</p>
              <p class="text-sm text-gray-500 dark:text-gray-400">Public Repos</p>
            </div>
            <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 shadow-sm">
              <p class="text-lg font-semibold text-gray-900 dark:text-white">${
                details.followers
              }</p>
              <p class="text-sm text-gray-500 dark:text-gray-400">Followers</p>
            </div>
            <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 shadow-sm">
              <p class="text-lg font-semibold text-gray-900 dark:text-white">${
                details.following
              }</p>
              <p class="text-sm text-gray-500 dark:text-gray-400">Following</p>
            </div>
          </div>

          
          <div class="space-y-2 text-sm">
            <p class="text-gray-600 dark:text-gray-400"><span class="font-semibold">Location:</span> ${
              details.location
            }</p>
            <p class="text-gray-600 dark:text-gray-400"><span class="font-semibold">Company:</span> ${
              details.company
            }</p>
            <p class="text-gray-600 dark:text-gray-400"><span class="font-semibold">Blog:</span> <a href="#" class="text-blue-600 dark:text-blue-400 hover:underline">${
              details.blog
            }</a></p>
            <p class="text-gray-600 dark:text-gray-400"><span class="font-semibold">Updated:</span> ${
              details.updated_at
            }</p>
          </div>
        </div>
        </div>`;

  cardBox.innerHTML = data;
}

searchbtn.addEventListener("click", function () {
  let username = usernameinp.value.trim();

  if (!username > 0) {
    alert("please enter name...");
  } else {
    getProfileData(username).then((data) => {
      console.log(data);
      decorateData(data);
    });

    getRepo(username).then((data) => {
      console.log(data);
    });
  }
});
