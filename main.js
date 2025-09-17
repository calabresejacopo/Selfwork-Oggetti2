let rubrica = {
  'contacts': [
      {'nome': 'Manu', 'telefono': '3331111111'},
      {'nome': 'Daniel', 'telefono': '3332222222'},
      {'nome': 'Mamma', 'telefono': '3333333333'},
      {'nome': 'Giada', 'telefono': '3334444444'}
  ],

  mostra_contatti: function(){
      this.contacts.forEach((contatto) => console.log(`Nome: ${contatto.nome}, Telefono: ${contatto.telefono}`));
  },

  mostraognicontatto: function(name){
    let contatto = this.contacts.find(contatto => contatto.nome === name);
      if (contatto) {
          console.log(`CONTATTO: ${contatto.nome}, Telefono: ${contatto.telefono}`);
      }else {
          console.log('Contatto non trovato');
      }
    
  },

  aggiungi_contatto: function(nome, telefono){
        this.contacts.push({'nome': nome, 'telefono': telefono});
        console.log(`Contatto ${nome} aggiunto`);
        
    },
    rimuovi_contatto: function(nomerimosso){
        let index = this.contacts.indexOf(nomerimosso); 
        this.contacts.splice(index, 1);
        console.log(`Contatto ${nomerimosso} rimosso`);
    },
    aggiorna_contatto: function(nome, nuovo_telefono){
        let contatto = this.contacts.find(contatto => contatto.nome === nome);
        if (contatto) {
            contatto.telefono = nuovo_telefono;
            console.log(`Contatto ${nome} aggiornato con nuovo telefono: ${nuovo_telefono}`);
        } else {
            console.log('Contatto non trovato');
        }
    }
};

rubrica.mostra_contatti();
rubrica.mostraognicontatto('Manu');
rubrica.aggiungi_contatto('Luca', '3335555555');
rubrica.rimuovi_contatto('Luca');
rubrica.aggiorna_contatto('Daniel', '3339999999');

