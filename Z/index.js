let hero = {
    name: 'Рыцарь',
    health: 100,
    attack: 12,
    armor: 2,
    critDamage: 1.5,
    critChance: 0.2,
    miss: 0.1,

    attackEnemy: function (enemy) {
        let isMiss = false;
        let isCrit = false;
        let message = "";
        let attack =(Math.floor(Math.random() * (this.attack - this.attack/2) + this.attack/2) - enemy.armor);
        if(Math.random() < this.critChance){
            attack*=this.critDamage;
            isCrit = true;
            message = 'Критический удар';
        }else{
            isCrit = false;
            message = '';
        }
        if (Math.random() < this.miss){
            attack = 0;
            isMiss = true;
            message = 'Промах'
        }else{
            isMiss = false;
            message = ''
        }
        enemy.health = enemy.health - attack;
        if (enemy.health < 0){
            enemy.health = 0;
        }
        alert(`
        ${this.name} атаковал ${enemy.name}.
        Нанесено ${attack} урона${isCrit ? message : ""}${isMiss ? message : ''}.
        Здоровье ${enemy.name} = ${enemy.health}`)
    }
}

let enemy = {
    name: 'Орк',
    health: 120,
    attack: 8,
    armor: 0,
    critDamage: 2,
    critChance: 0.1,
    miss: 0.3,

    attackHero: function (hero){
        let isMiss = false;
        let isCrit = false;
        let message = "";
        let attack =(Math.floor(Math.random() * (this.attack - this.attack/2) + this.attack/2) - hero.armor);
        if(Math.random() < this.critChance){
            attack*=this.critDamage;
            isCrit = true;
            message = 'Критический удар';
        }else{
            isCrit = false;
            message = '';
        }
        if (Math.random() < this.miss){
            attack = 0;
            isMiss = true;
            message = 'Промах'
        }else{
            isMiss = false;
            message = ''
        }
        hero.health -=attack;
        if(hero.health < 0){
            hero.health = 0;
        }
        alert(`
        ${this.name} атаковал ${hero.name}.
        Нанесено ${attack} урона.
        Здоровье ${hero.name} = ${hero.health}`)
    }
}

let deistvie = prompt(`На вас напал орк: \nваши действия (введите цифру):\n1.Атаковать\n2.Защищаться(увеличивает броню на 4)`);

while (hero.health >0 || enemy.health >0 ){
    deistvie = prompt;
    if(hero.health == 0 || enemy.health == 0){

        if(enemy.health == 0){
            console.log(`Победил ${hero.name}`)
        }else{
            console.log(`Победил ${enemy.name}`)
        }
        
        break;
    }
    
    switch (deistvie){
        case 1:
            hero.attackEnemy(enemy)
            break;
        case 2:
            hero.armor+=4;
            break;
    }
}