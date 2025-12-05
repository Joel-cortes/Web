var app = angular.module('slotMachineApp', []);

app.controller('GameController', function($scope, $timeout, $interval) {

    // 1. SÍMBOLOS DISPONIBLES
   
    var simbolosPosibles = [
        { id: 1, imagen: "cereza.jpg"},
        { id: 2, imagen: "limon.jpg"},
        { id: 3, imagen: "campana.jpg" },
        { id: 4, imagen: "estrella.jpg" },
        { id: 5, imagen: "sandia.jpg" }
    ];

    // Estado inicial
    $scope.carretes = [simbolosPosibles[0], simbolosPosibles[1], simbolosPosibles[2]];
    $scope.mensaje = "¡Prueba tu suerte!";
    $scope.estado = "";
    $scope.girando = false;

    // Estadísticas
    $scope.estadisticas = {
        ganadas: 0,
        casi: 0,
        perdidas: 0
    };

   
    // Función que obtiene un símbolo aleatorio
    
    function obtenerSimboloAleatorio() {
        var indice = Math.floor(Math.random() * simbolosPosibles.length);
        return simbolosPosibles[indice];
    }

    // 2. FUNCIÓN PRINCIPAL: GIRAR

    $scope.girar = function() {
        if ($scope.girando) return;

        $scope.girando = true;
        $scope.mensaje = "Girando...";
        $scope.estado = "";

        // Activar borde parpadeante
        var board = document.getElementById("gameBoard");
        board.classList.add("lights-anim");

        // Animación del giro (cambia rápido las imágenes)
        var animacion = $interval(function() {
            $scope.carretes = [
                obtenerSimboloAleatorio(),
                obtenerSimboloAleatorio(),
                obtenerSimboloAleatorio()
            ];
        }, 100);

        // Detener animación y evaluar resultado
        $timeout(function() {
            $interval.cancel(animacion);
            finalizarGiro();
        }, 1500);
    };

  
    // 3. EVALUAR RESULTADO FINAL
   
    function finalizarGiro() {

        var board = document.getElementById("gameBoard");

        // Detener borde animado
        board.classList.remove("lights-anim");

        // Resultado final
        var c1 = obtenerSimboloAleatorio();
        var c2 = obtenerSimboloAleatorio();
        var c3 = obtenerSimboloAleatorio();

        $scope.carretes = [c1, c2, c3];

     
        // GANASTE (3 iguales)
      
        if (c1.id === c2.id && c2.id === c3.id) {
            $scope.mensaje = "¡GANASTE!";
            $scope.estado = "GANASTE";
            $scope.estadisticas.ganadas++;

            board.classList.add("win-flash");
            confettiBurst();

            $timeout(() => board.classList.remove("win-flash"), 1000);
        }

        // CASI (2 iguales)
     
        else if (c1.id === c2.id || c1.id === c3.id || c2.id === c3.id) {
            $scope.mensaje = "¡CASI!";
            $scope.estado = "CASI";
            $scope.estadisticas.casi++;

            board.classList.add("near-glow");
            $timeout(() => board.classList.remove("near-glow"), 1000);
        }

        // PERDISTE 
    
        else {
            $scope.mensaje = "PERDISTE";
            $scope.estado = "PERDISTE";
            $scope.estadisticas.perdidas++;

            board.classList.add("lose-flash");
            $timeout(() => board.classList.remove("lose-flash"), 500);
        }

        $scope.girando = false;
    }

    // 4. EFECTO DE CONFETTI AL GANAR

    function launchConfetti() {
    for (let i = 0; i < 40; i++) {
        let c = document.createElement("div");
        c.classList.add("confetti");

        c.style.left = Math.random() * 100 + "vw";
        c.style.background = "hsl(" + Math.random() * 360 + ", 90%, 55%)";

        document.body.appendChild(c);

        setTimeout(() => c.remove(), 1600);
    }
}


});
