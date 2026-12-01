import { cleanup, render, screen, within } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import Home from "./Home";


describe('expense app testing',()=>{
    test(' my first test' , ()=>{
    let x = 10;
    let y = 5;
    let sum = x + y;

    expect(sum).toBe(15);
    })

// 1) check component render correctly or not
    test('check render',()=>{
        render(<Home/>)
        cleanup()
    })

    test('check main heading display' , ()=>{
        render(<Home/>);

        // method -1
        // let heading = screen.getByText('Expense Tracker App');
        // expect(heading).toBeInTheDocument();
        //method -2
        let heading = screen.getByRole('heading',{name:"Expense Tracker App"})
        expect(heading).toBeInTheDocument();
        cleanup()
    })

    test('should display 4 initial expenses', ()=>{
            render(<Home/>);
            // let rows = screen.getAllByRole('row');  //[]
            // expect(rows.length).toBe(5);

            let table = document.getElementById('table1');
            let allrows = within(table).getAllByRole('row')
            expect(allrows.length).toBe(5)
    })

    
    




})

