const input = document.querySelector('.search-box input');
const infoBox = document.querySelector('.info-box');

input.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        const value = input.value.trim();
        if (value) getData(value);
    }
});

async function getData(username) {
    try {
        const url = `https://api.github.com/users/${username}`;
        const res = await fetch(url);
        if (!res.ok) {
            infoBox.innerHTML = `<p class="error">User not found</p>`;
            return;
        }
        const data = await res.json();

        const dateData = data.created_at ? new Date(data.created_at).toLocaleDateString() : 'N/A';
        const twitter = data.twitter_username ?? 'Not available';
        const website = data.blog && data.blog !== '' ? data.blog : 'Not available';
        const company = data.company ?? 'Not available';
        const bio = data.bio ?? 'This profile has no bio';
        const location = data.location ?? 'Not available';

        infoBox.innerHTML = `
            <div class="user-details">
                <div class="img-box">
                    <img src="${data.avatar_url}" alt="${data.login}">
                </div>
                <div class="details">
                    <h3 class="name">${data.name ?? data.login}</h3>
                    <h3 class="username">@${data.login}</h3>
                    <span class="join-date">Joined ${dateData}</span>
                </div>
                <p class="bio">${bio}</p>
                <div class="user-profile">
                    <div class="repos">
                        <h2>${data.public_repos ?? 0}</h2>
                        <span>Repos</span>
                    </div>
                    <div class="followers">
                        <h2>${data.followers ?? 0}</h2>
                        <span>Followers</span>
                    </div>
                    <div class="following">
                        <h2>${data.following ?? 0}</h2>
                        <span>Following</span>
                    </div>
                </div>
                <div class="user-other-details">
                    <p><i class="fa-solid fa-building"></i> ${company}</p>
                    <p><i class="fa-solid fa-location-pin"></i> ${location}</p>
                    <p><i class="fa-solid fa-link"></i> ${website}</p>
                    <p><i class="fa-solid fa-x-twitter"></i> ${twitter}</p>
                </div>
            </div>
        `;
    } catch (err) {
        console.error(err);
        infoBox.innerHTML = `<p class="error">Error fetching user</p>`;
    }
}

// Example initial load
getData('github');


