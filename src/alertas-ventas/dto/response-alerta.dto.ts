export interface ResponseAlertaDto {
  message: string;
  data:
    | {
        id: string;
        tipo: string;
        prospectoId: string;
        prospectoNombre?: string;
        vendedorId: string;
        vendedorNombre?: string;
        scoreDisparador: number | null;
        diasRestantes: number | null;
        estado: string;
        notas: string | null;
        createdAt: Date;
        updatedAt: Date;
      }
    | Array<{
        id: string;
        tipo: string;
        prospectoId: string;
        prospectoNombre?: string;
        vendedorId: string;
        vendedorNombre?: string;
        scoreDisparador: number | null;
        diasRestantes: number | null;
        estado: string;
        notas: string | null;
        createdAt: Date;
        updatedAt: Date;
      }>;
}