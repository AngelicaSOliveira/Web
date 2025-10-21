const PageController = {
    home: (req, res) => {
      const isLoggedIn = true;
      const username = "Angélica";
  
      res.render('home', {
        isLoggedIn,
        username
      });
    },
  
    about: (req, res) => {
      res.render('about');
    },

    angora: (req, res) => {
      const isLoggedIn = true;
      const username = "Angélica";
  
      res.render('angora', {
        isLoggedIn,
        username,
        title:"Coelho Angorá"
      });
    },
  };
  
  module.exports = PageController;
  