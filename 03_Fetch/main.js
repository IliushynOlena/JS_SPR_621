// const gitHubUsers = 'https://api.github.com/users';


// async function showGitHubUsers() {
//     const responce = await fetch(gitHubUsers)

//    const users =  await responce.json()

// console.log(users);
// console.log(users[0]);
// console.log(users[0].login);
// }

// showGitHubUsers() ;
const gitHubUsers = 'https://api.github.com/users';

const avatarImg = document.getElementById('avatar-id');

async function showGitHubUsers(url) {
    const response = await fetch(url);
    const json = await response.json();     
            console.log(json);     
            console.log(response.status);     
            console.log(json[0].login);     
            console.log(json[0].avatar_url);   
            //avatarImg.src = json[0].avatar_url;  
}

async function showGitHubUserAvatar(login){
     const response = await fetch(gitHubUsers + '/' + login);
     const user = await response.json(); 
     console.log(user.avatar_url);
     avatarImg.src = user.avatar_url;
    }

//showGitHubUsers(apiPrivat);
// showGitHubUsers(gitHubUsers);
// showGitHubUserAvatar('IliushynOlena');
showGitHubUserAvatar('NesterenkoRoman');
//showGitHubUserAvatar('DimasUA123');
//showGitHubUserAvatar('OLExBs');
