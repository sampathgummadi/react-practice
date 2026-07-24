const parent  = React.createElement("div", {id:"parent"}, React.createElement("div", {id:"child"},
     [React.createElement("h1", {id:"heading"}, "this is from h1"), React.createElement("h2", {id:"heading"}, "this is from h2")]));


const root  = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);