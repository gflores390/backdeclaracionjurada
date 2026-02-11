import { ActividadAdministrativa, ActividadDocente, ActividadExtra, ProfesionalJubilado } from "src/reports/declaracion-jurada.interface";
import { PersonaInterface } from "./persona.interface";


export interface sugerenciaDeclaracionJuradaInterface {
    actividadesDocentes: ActividadDocente[];
    actividadesAdministrativas: ActividadAdministrativa[];
    actividadesExtras: ActividadExtra[];
    profesionalesJubilados: ProfesionalJubilado[];
}
export interface personaFormularioInterface {
    persona: PersonaInterface;
    sugerenciasDeclaracionJurada: sugerenciaDeclaracionJuradaInterface;
}