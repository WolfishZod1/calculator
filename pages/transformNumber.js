export default function transformNumber(content, number) {
    switch (content) {
        case "x²" :
            return Number(number) ** 2;
        case "±" :
            return Number(number) * (-1);
        case "π" :
            return 3.14;
        case "1/x" :
            return Number(number) ** (-1);
        case "√" :
            return Number(number) ** (1/2);
        default:
            return content
        
    }
}