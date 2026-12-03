class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        let seen = {}
        let seenR = {0:{},1:{},2:{},3:{},4:{},5:{},6:{},7:{},8:{}}
        let seenC = {0:{},1:{},2:{},3:{},4:{},5:{},6:{},7:{},8:{}}
        let r = 0
        let c = 0
        let maxCol = 3
        let minCol = 0
        let minRow = 0
        for(r=minRow; r<board.length; r++){
            for(c=minCol; c<maxCol; c++){
                console.log(r, c)
                if(board[r][c] == '.') continue

                if(seenR[r][board[r][c]]) return false
                else seenR[r][board[r][c]] = true

                if(seenC[c][board[r][c]]) return false
                else seenC[c][board[r][c]] = true

                if(seen[board[r][c]]===true) return false
                else seen[board[r][c]] = true
            }
            
            if( (r+1)%3==0 ){
                seen = {}
                if( maxCol==board.length ){
                    maxCol = 3
                    minCol = 0
                    minRow += 3
                }
                else{
                    r = minRow-1
                    maxCol += 3
                    minCol += 3
                }
            }
        }

        return true   
    }
}
