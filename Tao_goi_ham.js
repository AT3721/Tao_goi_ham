function processConfirm(answer) {
    if (answer) {
        return "EExecellent. We'll play a nice game of chess."
    }
    return "MMaybe later then.";
}
let confirmAnswer = confirm("Shall we play a game?");
let theAnswer = processConfirm(confirmAnswer);
alert(theAnswer);