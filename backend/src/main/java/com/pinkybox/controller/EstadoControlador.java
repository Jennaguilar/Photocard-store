package com.pinkybox.controller;

import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class EstadoControlador {

    @GetMapping("/estado")
    public Map<String, Object> obtenerEstado() {
        return Map.of(
            "exito", true,
            "datos", Map.of(
                "servicio", "PinkyBox",
                "estado", "activo"
            )
        );
    }
}