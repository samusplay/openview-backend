export interface ResponseVendedorDto {
  message: string;
  data:
    | {
        id: string;
        nombre: string;
        email: string;
        region: string;
        activo: boolean;
      }
    | Array<{
        id: string;
        nombre: string;
        email: string;
        region: string;
        activo: boolean;
      }>;
}