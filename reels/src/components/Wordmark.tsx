import React from 'react';
import {colors, fonts} from '../brand';
import {LogoMark} from './LogoMark';

/** "COHORT ZER◉" with the optional FOUNDERS' FILES line underneath. */
export const Wordmark: React.FC<{
	fontSize: number;
	showTagline?: boolean;
	onRed?: boolean;
}> = ({fontSize, showTagline = true, onRed = false}) => {
	const zeroColor = onRed ? colors.white : colors.red;
	return (
		<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
			<div
				style={{
					display: 'flex',
					alignItems: 'center',
					fontFamily: fonts.sans,
					fontWeight: 700,
					fontSize,
					letterSpacing: '0.16em',
					color: colors.white,
					lineHeight: 1,
				}}
			>
				<span>COHORT&nbsp;</span>
				<span style={{color: zeroColor}}>ZER</span>
				<span style={{marginLeft: fontSize * 0.04, display: 'flex'}}>
					<LogoMark size={fontSize * 0.95} animate={false} glow={false} color={zeroColor} />
				</span>
			</div>
			{showTagline ? (
				<div
					style={{
						marginTop: fontSize * 0.55,
						display: 'flex',
						alignItems: 'center',
						gap: fontSize * 0.45,
						fontFamily: fonts.sans,
						fontWeight: 500,
						fontSize: fontSize * 0.36,
						letterSpacing: '0.42em',
						color: '#D6D6DC',
					}}
				>
					<span style={{width: fontSize * 1.1, height: 2, background: zeroColor}} />
					<span>FOUNDERS’ FILES</span>
					<span style={{width: fontSize * 1.1, height: 2, background: zeroColor}} />
				</div>
			) : null}
		</div>
	);
};
