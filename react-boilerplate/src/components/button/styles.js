import styled from 'styled-components'


export const MyButton = styled.button `
    color: white;
        background-color: #1237c7;
        border: 1px solid rgba(255, 255, 255, 0.24);
        border-radius: 999px;
        padding: 15px 24px;
        font: 600 0.9rem 'Open Sans', sans-serif;
        cursor: pointer;
        transition: transform 180ms ease, background-color 180ms ease;

        &:hover {
            background-color: #294ee1;
            transform: translateY(-2px);
        }

        &:focus-visible {
            outline: 3px solid rgba(206, 206, 255, 0.7);
            outline-offset: 4px;
        }
`


    
    

    

    
