<?php

namespace App\Form;

use App\Entity\Contact;
use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\OptionsResolver\OptionsResolver;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\Extension\Core\Type\EmailType;
use Symfony\Component\Form\Extension\Core\Type\TextareaType;
use Symfony\Component\Form\Extension\Core\Type\SubmitType;
use Symfony\Component\Validator\Constraints\NotBlank;


class ContactType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void{
        $builder
        ->add('nom', TextType::class, [
            'attr' => ['class'=> 'form-control','data-validate' =>'nom'],
            'label_attr' => ['class'=>'fw-bold'],
            'constraints' => [
                new NotBlank([
                    'message' => 'Veuillez saisir un nom',
                ]),
            ],
        ])
        ->add('sujet', TextType::class, ['attr' => ['class'=> 'form-control','data-validate' =>'sujet'], 'label_attr' => ['class'=>'fw-bold']])
        ->add('email', EmailType::class, ['attr' => ['class'=> 'form-control','data-validate' =>'email'], 'label_attr' => ['class'=>'fw-bold']])
        ->add('message', TextareaType::class, ['attr' => ['class'=> 'form-control', 'rows'=>'7', 'cols'=> '7','data-validate' => 'message'], 'label_attr' => ['class'=> 'fw-bold']])
        
        ->add('envoyer', SubmitType::class, ['attr' => ['class'=> 'btn bg-primary text-white m-4', 'disabled' => 'disabled'],'row_attr' => ['class' => 'text-center'],])
        ;

    }

    public function configureOptions(OptionsResolver $resolver): void{
        $resolver->setDefaults([
            'data_class' => Contact::class,
        ]);
    }
}
