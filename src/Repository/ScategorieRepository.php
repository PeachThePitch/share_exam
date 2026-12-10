<?php

namespace App\Repository;

use App\Entity\Scategorie;
use App\Entity\Categories;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<Scategorie>
 */
class ScategorieRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Scategorie::class);
    }

    public function trouverDoublon(int $numero, Categories $categorie): int
    {
        $qb = $this->createQueryBuilder('s')
            ->select('COUNT(s)')
            ->where('s.numero = :numero')
            ->andWhere('s.categorie = :categorie')
            ->setParameter('numero', $numero)
            ->setParameter('categorie', $categorie->getId());

        return $qb->getQuery()->getSingleScalarResult();
    }

}
