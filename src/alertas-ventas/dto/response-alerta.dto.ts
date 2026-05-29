export interface ResponseAlertaDto {
  message: string;
  data:
    | {
        id: string;
        prospectoId: string;
        prospectoNombre?: string;
        vendedorId: string;
        vendedorNombre?: string;
        scoreDisparador: number;
        estado: string;
        notas: string | null;
        createdAt: Date;
        updatedAt: Date;
      }
    | Array<{
        id: string;
        prospectoId: string;
        prospectoNombre?: string;
        vendedorId: string;
        vendedorNombre?: string;
        scoreDisparador: number;
        estado: string;
        notas: string | null;
        createdAt: Date;
        updatedAt: Date;
      }>;
}