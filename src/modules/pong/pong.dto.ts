export interface PongDto {
  message: string;
  createdAt: string;
}

export interface PongCreateDto {
  message: string;
}

export type PongUpdateDto = Partial<PongCreateDto>;