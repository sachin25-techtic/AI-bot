import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export class ChatRequestDto {
  /** Omit on the first message; the server creates a conversation and returns its id. */
  @IsOptional()
  @IsUUID()
  conversationId?: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(8000)
  message!: string;

  /** (Phase 2) Answer from uploaded documents, with citations. */
  @IsOptional()
  @IsBoolean()
  useDocuments?: boolean;

  /**
   * Only search these documents (ids from GET /api/documents).
   * Omit it, or send an empty list, to search all documents.
   */
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(1000)
  @IsInt({ each: true })
  @Min(1, { each: true })
  documentIds?: number[];

  /** 0 = predictable, higher = more random. Omit for the default (0.7 chat, 0.1 documents). */
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(2)
  temperature?: number;
}
