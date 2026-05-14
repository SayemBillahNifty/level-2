// rest operator

const inviteFriends = (...friends: string[]) => {
    friends.forEach((friend: string) => console.log(friend))
}

inviteFriends("sayem", "naeem", "fahim")