import {createGlobalStyle} from 'styled-components'
 
const myGlobalStyles= createGlobalStyle`
    *{
        margin: 0;
        padding: 0;
        box-sizing: border-box;}

    body{
        background-color: #000000;
    }

    p{
        color: white;
        font-size: 20px;
    }
`

export default myGlobalStyles