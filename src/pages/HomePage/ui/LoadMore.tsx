import { Alert, CircularProgress, Stack } from '@mui/material';
import { useRef } from 'react';
import { useLoadMore } from '../model/useLoadMore';

export const LoadMore = () => {
	const ref = useRef<HTMLDivElement>(null);
	const { isEndOfList, isFetching } = useLoadMore({ ref });

	return (
		<Stack
			sx={{

				justifyContent: 'center',
				alignItems: 'center',
				my: 5
			}}
			ref={ref}
			direction='row'
		>
			{isFetching && <CircularProgress />}
			{isEndOfList && <Alert severity='success'>End of list!</Alert>}
		</Stack>
	);
};
