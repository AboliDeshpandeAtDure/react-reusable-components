import {Component} from 'react';

interface ListItemProps{
    text:string;
}


export class ListItems extends Component<ListItemProps>{

    componentDidMount() {
        console.log("ListItem Mounted");
    }

    render() {
        
        return<li>{this.props.text}</li>
    }
}