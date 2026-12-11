import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { TipoMovimentacao } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMovimentacaoDto } from './dto/create-movimentacao.dto';

@Injectable()
export class MovimentacoesService {
  constructor(private readonly prisma: PrismaService) {}

  listarTodas() {
    return this.prisma.movimentacao.findMany({
      orderBy: { criadoEm: 'desc' },
      include: {
        produto: {
          include: {
            categoria: { select: { id: true, nome: true } },
          },
        },
      },
    });
  }

  async criar(dto: CreateMovimentacaoDto) {
    return this.prisma.$transaction(async (tx) => {
      const produto = await tx.produto.findUnique({
        where: { id: dto.produtoId },
        select: { id: true, quantidade: true },
      });

      if (!produto) {
        throw new NotFoundException('Produto não encontrado.');
      }

      if (dto.tipo === TipoMovimentacao.SAIDA) {
        // A condição no próprio UPDATE evita consumir estoque que já foi
        // comprometido por outra requisição concorrente.
        const atualizacao = await tx.produto.updateMany({
          where: {
            id: dto.produtoId,
            quantidade: { gte: dto.quantidade },
          },
          data: { quantidade: { decrement: dto.quantidade } },
        });

        if (atualizacao.count === 0) {
          const estoqueAtual = await tx.produto.findUnique({
            where: { id: dto.produtoId },
            select: { quantidade: true },
          });

          const disponivel = estoqueAtual?.quantidade ?? produto.quantidade;
          throw new BadRequestException(
            `Estoque insuficiente. Disponível: ${disponivel}, solicitado: ${dto.quantidade}`,
          );
        }
      } else {
        await tx.produto.update({
          where: { id: dto.produtoId },
          data: { quantidade: { increment: dto.quantidade } },
        });
      }

      return tx.movimentacao.create({
        data: {
          produtoId: dto.produtoId,
          tipo: dto.tipo,
          quantidade: dto.quantidade,
        },
        include: {
          produto: {
            include: {
              categoria: { select: { id: true, nome: true } },
            },
          },
        },
      });
    });
  }
}
