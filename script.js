        function mostrarSobre() {
            document.getElementById("inicio").style.display = "none";
            document.getElementById("sobre").style.display = "block";
        }

        function mostrarMprojetos(){
        	document.getElementById("inicio").style.display = "none";
        	document.getElementById("Mprojetos").style.display = "block";
        }

        function voltarInicio() {
            document.getElementById("sobre").style.display = "none";
            document.getElementById("Mprojetos").style.display = "none";
            document.getElementById("inicio").style.display = "block";
        }