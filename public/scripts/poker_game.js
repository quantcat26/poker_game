const PokerGame = (function() {
    // This stores the player's hand
    let player = [];

    const init = function() {
        $("#start-game-button").on("click", function() {
            // Ask the server to start the game
            fetch("/start")
                .then((res) => res.json())
                .then((json) => {
                    if (json.error) {
                        alert(json.error);
                        return;
                    }

                    // Show the game play area
                    $("#card-game-start-page").hide();
                    $("#card-game-play-page").show();
                    $("#result").hide();

                    // Show an empty hand for the computer
                    Hand.draw($("#computer-hand"), new Array(5), false);

                    //
                    // Get and show the player's hand
                    //

                    // Add your code here
                    //console.log(json);
                    player = json.hand;
                    Hand.draw($("#player-hand"), player, true);

                })
                .catch((err) => { alert(err); });
        });

        $("#replace-cards-button").on("click", function() {
            // Construct the cards to be replaced
            const cards = [];
            $("#player-hand .flipped").each(function(idx, el) {
                cards.push($(el).attr("data-card"));
            });
            const json = JSON.stringify({ cards });

            //
            // Replace the cards for the player by
            // sending a POST request to the server
            //

            // Add your code here
            fetch("/replacecards", {
                method: "POST", 
                headers:{"Content-Type":"application/json"},
                body: json})
                .then(res => res.json())
                .then(json => {
                    if(json.error){
                        alert(json.error);
                        return;
                    }
                    // draw card
                    console.log(json);
                    player = json.hand;
                    Hand.draw($("#player-hand"), player, true);
                })
                .catch(err =>{ alert(err);})
                });

        $("#confirm-hand-button").on("click", function() {
            //
            // Confirm the hand for the player by sending
            // a GET request to the server
            //

            // Add your code here
            fetch("/confirm")
                .then(res => res.json())
                .then(json => {
                    if(json.error){
                        alert(json.error);
                        return;
                    }

                    console.log(json);

                    // 1. Show the player's hand and the computer's hand
                    Hand.draw($("#computer-hand"), json.computer.hand, false);
                    Hand.draw($("#player-hand"), json.player.hand, true);
                    // 2. Show the result - the winner of the game  
                    let resultText = "";
                    if (json.winner === 1) {
                        resultText = "You win!";
                    }
                    else if (json.winner === 2) {
                        resultText = "The computer wins!";
                    }

                    $("#result").text(resultText).show();

                })
                .catch(err=>{ alert(err); });

        });
    }

    return { init };
})();
