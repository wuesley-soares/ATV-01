import { Body, Controller, Get, Post } from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiOkResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateMovimentacaoDto } from './dto/create-movimentacao.dto';
import { MovimentacoesService } from './movimentacoes.service';

@ApiTags('movimentacoes')
@Controller('movimentacoes')
export class MovimentacoesController {
  constructor(private readonly movimentacoesService: MovimentacoesService) {}

  @Get()
  @ApiOkResponse({ description: 'Histórico em ordem da mais recente para a mais antiga.' })
  listarTodas() {
    return this.movimentacoesService.listarTodas();
  }

  @Post()
  @ApiCreatedResponse({ description: 'Movimentação registrada e estoque atualizado.' })
  criar(@Body() dto: CreateMovimentacaoDto) {
    return this.movimentacoesService.criar(dto);
  }
}
