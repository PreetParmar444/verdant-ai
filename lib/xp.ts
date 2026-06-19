export function calculateXP(question: string) {

    const words =
        question.split(" ").length;

    return Math.min(

        50,

        words * 2

    );

}