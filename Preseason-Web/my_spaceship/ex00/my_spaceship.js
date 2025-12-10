function my_spaceship(flight_path) {
    let X = 0;
    let Y = 0;
    let direction = 'up';

    let change_orientaion = {
        'up': {
            'R': 'right',
            'L': 'left'
        },
        'right': {
            'R': 'down',
            'L': 'up'
        },
        'down': {
            'R': 'left',
            'L': 'right'
        },
        'left': {
            'R': 'up',
            'L': 'down'
        }
    }


    for (let index = 0; index < flight_path.length; index++) {
        
        if (flight_path[index] === 'A') {
            if (direction === 'right') X++;
            if (direction === 'left') X--;
            if (direction === 'up') Y--;
            if (direction === 'down') Y++;
        }

        if (flight_path[index] === 'R') {
            direction = change_orientaion[direction]['R'];
        }
        if (flight_path[index] === 'L') {
            direction = change_orientaion[direction]['L'];
        }
    }


    let final_coordinates_destination = `{x: ${X}, y: ${Y}, direction: '${direction}'}`

    return final_coordinates_destination;
}