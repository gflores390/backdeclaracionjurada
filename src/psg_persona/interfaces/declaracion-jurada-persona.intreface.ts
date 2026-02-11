import { ActividadAdministrativa, ActividadDocente, ActividadExtra, ProfesionalJubilado } from "src/reports/declaracion-jurada.interface";
import { PersonaInterface } from "./persona.interface";



export interface personaFormularioInterface {
    persona: PersonaInterface;
    actividadesDocentes: ActividadDocente[];
    actividadesAdministrativas: ActividadAdministrativa[];
    actividadesExtras: ActividadExtra[];
    profesionalesJubilados: ProfesionalJubilado[];
}