const aboutSectionLinks = {
    "linkedin" : "https://www.linkedin.com/in/arindam1012/",
    "leetcode" : "https://leetcode.com/u/charindam/",
    "github" : "https://github.com/ArindamChakraborty1012"
};

function openLink(button) {

    const platform = ["linkedin", "leetcode", "github"]
        .find(name => button.classList.contains(name));

    if (platform) {
        window.open(aboutSectionLinks[platform], "_blank");
    }
}