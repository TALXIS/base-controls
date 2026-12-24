import React from 'react'
import { IControlRenderProps, useField } from '@talxis/frontend'
import { Rating, RatingSize } from '@fluentui/react'

export const StarRating = (props: IControlRenderProps) => {
    const field = useField()
    const rating = Number(field?.getValue() ?? 0)

    return <Rating
        id={props.id}
        max={5}
        size={RatingSize.Large}
        styles={{ ratingStarFront: { color: '#eaa300' } }}
        rating={rating}
        allowZeroStars
        disabled={props.disabled}
        ariaLabel={props.field.getColumn().displayName}
        ariaLabelFormat='{0} of {1} stars'
        onChange={(_, value) => field?.setValue(value ?? 0)} />
}
