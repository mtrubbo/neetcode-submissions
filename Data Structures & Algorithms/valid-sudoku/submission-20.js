class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        let seenGrid = {0:{},1:{},2:{},3:{},4:{},5:{},6:{},7:{},8:{}}
        let seen = {}
        let gridSum=0
        for(let r=0; r<board.length; r++){
            gridSum = Math.floor(r/3) * 3
            console.log(seenGrid)
            console.log(seen)
            for(let c=0; c<board.length; c++){
                if(board[r][c] == '.') continue
                console.log(r,c, board[r][c])

                let gridN = gridSum + Math.floor(c/3)
                console.log('grid:',gridN)
                if(seenGrid[gridN][board[r][c]]) return false
                else seenGrid[gridN][board[r][c]] = true

                if(seen[board[r][c]]===true) return false
                else seen[board[r][c]] = true
            }
            seen = {}
        }
        

        for(let c=0; c<board.length; c++){
            for(let r=0; r<board.length; r++){
                if(board[r][c] == '.') continue

                if(seen[board[r][c]]===true) return false
                else seen[board[r][c]] = true
            }
            seen = {}
        }

        return true   
    }
}
