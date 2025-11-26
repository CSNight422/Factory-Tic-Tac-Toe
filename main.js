const calculator = (function(){
    var winOrTie = true;
    var turnCount = 0;
    var gameArr = [0,1,2,3,4,5,6,7,8];
    var printGameArr = function(){
        for (let i = 0; i < 9; i = i+3){
            console.log(gameArr[i], gameArr[i+1], gameArr[i+2])
        }
    }
    const player = function(name,symbol){
        this.name = name; //key and value pair
        this.symbol = symbol;
    }
    const gameFlow = function(){
        //decide player order - 
        //player 1 picks array spot and replaces that value with thier symbol
        let allButtons = document.querySelectorAll('button');
        for (items of allButtons){
            items.style.backgroundColor = 'blue';
            console.log(items);
            items.onclick = function(){
            items.style.backgroundColor = 'red';
        }
        }
       
        // var choice;
        // do{
        //     if(calculator.turnCount % 2 == 0 ){
        //         do{
        //             choice = prompt('Player 1 pick nontaken spot to replace with symbol');
        //         } while(typeof calculator.gameArr[choice] != 'number');
        //         calculator.turnCount++;
        //         calculator.gameArr[choice] = xPlayer.symbol;
        //     }
        //     else{
        //         do{
        //             choice = prompt('Player 2 pick nontaken spot to replace with symbol');
        //         } while(typeof calculator.gameArr[choice] != 'number');
        //         calculator.turnCount++;
        //         calculator.gameArr[choice] = oPlayer.symbol;
        //     }
            
        //     console.log(calculator.printGameArr());
        //     calculator.findWinOrTie();
        // }while(calculator.winOrTie == true);
        
    }
    const findWinOrTie = function(){
        if((gameArr[0]== 'X' && gameArr[1] == 'X' && gameArr[2] == 'X')
        || gameArr[3]== 'X' && gameArr[4] == 'X' && gameArr[5] == 'X' 
        || gameArr[6]=='X' && gameArr[7] == 'X' && gameArr[8] == 'X'
        || gameArr[0]=='X' && gameArr[3] == 'X' && gameArr[6] == 'X'
        || gameArr[1]=='X' && gameArr[7] == 'X' && gameArr[4] == 'X'
        || gameArr[2]=='X' && gameArr[5] == 'X' && gameArr[8] == 'X'
        || gameArr[0]=='X' && gameArr[4] == 'X' && gameArr[8] == 'X'
        || gameArr[2]=='X' && gameArr[4] == 'X' && gameArr[6] == 'X'
        || gameArr[0]== 'O' && gameArr[1] == 'O' && gameArr[2] == 'O'
        || gameArr[3]== 'O' && gameArr[4] == 'O' && gameArr[5] == 'O' 
        || gameArr[6]=='O' && gameArr[7] == 'O' && gameArr[8] == 'O'
        || gameArr[0]=='O' && gameArr[3] == 'O' && gameArr[6] == 'O'
        || gameArr[1]=='O' && gameArr[7] == 'O' && gameArr[4] == 'O'
        || gameArr[2]=='O' && gameArr[5] == 'O' && gameArr[8] == 'O'
        || gameArr[0]=='O' && gameArr[4] == 'O' && gameArr[8] == 'O'
        || gameArr[2]=='O' && gameArr[4] == 'O' && gameArr[6] == 'O'){
            console.log(calculator.gameArr);
            calculator.winOrTie = false;
            console.log('WIN');
        }
        else if(calculator.turnCount == 9){
            calculator.turnCount = 0;
            calculator.winOrTie = false;
            console.log('Tie');
        }
        
    
    }
    const createDisplay = function(){
        const playerOneName = prompt('Player 1 name');
        const playerTwoName = '';
        let bodyRef = document.querySelector('body');
        let formRef = document.createElement('form');
        let playerOneLabel = document.createElement('label');
        let playerOneInput = document.createElement('input');
        playerOneInput.type = 'text';
        playerOneInput.id = 'playerOneName';
        playerOneInput.name = 'plyaerOneName';
        let playerTwoLabel = document.createElement('label');
        let playerTwoInput = document.createElement('input');
        playerTwoInput.type = 'text';
        playerTwoInput.id = 'playerOneName';
        playerTwoInput.name = 'plyaerOneName';
        bodyRef.appendChild(formRef);
        formRef.appendChild(playerOneLabel);
        formRef.appendChild(playerOneInput);

        formRef.appendChild(playerTwoLabel);
        formRef.appendChild(playerTwoInput);
        
        let gridDiv = document.createElement('div');
        gridDiv.classList.add('gridHolder');
        bodyRef.appendChild(gridDiv);

        for(let i = 0; i < 9; i++){
            let gridHoldItems = document.createElement('div');
            gridDiv.appendChild(gridHoldItems);

            let gridButton = document.createElement('button');
            gridButton.classList.add(`item${i}`);
            gridButton.style.width = '40px';
            gridButton.style.height = '20px';
            gridHoldItems.appendChild(gridButton);

            let gridItem = document.createElement('p');
            gridItem.classList.add(`item${i}`);
            gridItem.textContent = `${i}`;
            gridHoldItems.appendChild(gridItem);
        };

    }
    return {createDisplay,turnCount, winOrTie,findWinOrTie, gameArr, printGameArr, gameFlow, player};
})()

const xPlayer = new calculator.player('Daniel','X');
const oPlayer = new calculator.player('John', 'O');
calculator.createDisplay();
calculator.gameFlow();
// calculator.gameFlow();
// console.log(calculator.printGameArr());
