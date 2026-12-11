import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProdutoDto } from './dto/create-produto.dto';

@Injectable()
export class ProdutosService {
  constructor(private readonly prisma: PrismaService) {}

  listarTodos() {
    return this.prisma.produto.findMany({
      orderBy: { nome: 'asc' },
      include: { categoria: { select: { id: true, nome: true } } },
    });
  }

  async buscarPorId(id: number) {
    const produto = await this.prisma.produto.findUnique({
      where: { id },
      include: { categoria: { select: { id: true, nome: true } } },
    });

    if (!produto) {
      throw new NotFoundException('Produto não encontrado.');
    }

    return produto;
  }

  async criar(dto: CreateProdutoDto) {
    const categoria = await this.prisma.categoria.findUnique({
      where: { id: dto.categoriaId },
      select: { id: true },
    });

    if (!categoria) {
      throw new NotFoundException('Categoria não encontrada.');
    }

    return this.prisma.produto.create({
      data: {
        nome: dto.nome,
        preco: dto.preco,
        quantidade: dto.quantidade,
        categoriaId: dto.categoriaId,
      },
      include: { categoria: { select: { id: true, nome: true } } },
    });
  }

  async remover(id: number) {
    const produto = await this.prisma.produto.findUnique({
      where: { id },
      include: { _count: { select: { movimentacoes: true } } },
    });

    if (!produto) {
      throw new NotFoundException('Produto não encontrado.');
    }

    if (produto._count.movimentacoes > 0) {
      throw new ConflictException(
        'Não é possível remover um produto que possui movimentações registradas.',
      );
    }

    await this.prisma.produto.delete({ where: { id } });
    return { mensagem: 'Produto removido com sucesso.' };
  }
}
