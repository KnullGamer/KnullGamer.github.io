let csvData = [];

function TF(value){

    return value
        ? "T"
        : "F";

}

function toLogic(value){

    return Number(value) > 0;

}

function insertText(text){

    document
        .getElementById(
            "equation"
        )
        .value += text;

}

function evaluateEquation(
    expr,
    p,
    q,
    r
){

    expr = expr
        .replace(/\^/g,"&&")
        .replace(/v/g,"||")
        .replace(/x/g,"!==")
        .replace(/~/g,"!");

    try{

        return Function(
            "p",
            "q",
            "r",
            `
            return Boolean(
                ${expr}
            );
            `
        )(p,q,r);

    }

    catch(error){

        throw new Error(
            "Invalid Equation"
        );

    }

}

function generateTruthTable(){

    const expr =
        document
        .getElementById(
            "equation"
        )
        .value;

    if(!expr){

        alert(
            "Enter an equation."
        );

        return;
    }

    csvData = [
        ["P","Q","R","Result"]
    ];

    let html = `

    <table>

    <tr>

    <th>P</th>
    <th>Q</th>
    <th>R</th>
    <th>Result</th>

    </tr>

    `;

    const values =
        [false,true];

    try{

        for(let p of values){

            for(let q of values){

                for(let r of values){

                    let result =
                        evaluateEquation(
                            expr,
                            p,
                            q,
                            r
                        );

                    html += `

                    <tr>

                    <td>${TF(p)}</td>

                    <td>${TF(q)}</td>

                    <td>${TF(r)}</td>

                    <td>${TF(result)}</td>

                    </tr>

                    `;

                    csvData.push([

                        TF(p),
                        TF(q),
                        TF(r),
                        TF(result)

                    ]);
                }
            }
        }

        html += "</table>";

        document
            .getElementById(
                "truthTable"
            )
            .innerHTML = html;

    }

    catch(error){

        alert(
            error.message
        );

    }

}

function exportCSV(){

    if(
        csvData.length === 0
    ){

        alert(
            "Generate a truth table first."
        );

        return;
    }

    let csv =
        csvData
        .map(
            row =>
            row.join(",")
        )
        .join("\n");

    let blob =
        new Blob(
            [csv],
            {
                type:"text/csv"
            }
        );

    let link =
        document
        .createElement("a");

    link.href =
        URL
        .createObjectURL(
            blob
        );

    link.download =
        "truth-table.csv";

    link.click();

}

function testGate(){

    const gate =
        document
        .getElementById(
            "gate"
        )
        .value;

    const p =
        toLogic(
            document
            .getElementById(
                "pValue"
            ).value
        );

    const q =
        toLogic(
            document
            .getElementById(
                "qValue"
            ).value
        );

    let result;

    switch(gate){

        case "AND":
            result = p && q;
            break;

        case "OR":
            result = p || q;
            break;

        case "XOR":
            result = p !== q;
            break;

        case "NAND":
            result = !(p && q);
            break;

        case "NOR":
            result = !(p || q);
            break;

        case "XNOR":
            result = p === q;
            break;

    }

    document
        .getElementById(
            "gateResult"
        )
        .innerHTML =

        `
        P = ${TF(p)}<br>
        Q = ${TF(q)}<br><br>
        ${gate} = ${TF(result)}
        `;

}

document
.getElementById(
    "themeToggle"
)
.addEventListener(
    "click",
    () => {

        document.body
            .classList
            .toggle(
                "dark"
            );

    }
);